import { LoaderFill, Spinner } from '@ouestware/loaders';
import cx from 'classnames';
import { isNil, omit } from 'lodash';
import { type FC, ReactNode, useMemo } from 'react';
import { RiFile3Line, RiHistoryLine, RiListSettingsLine, RiPriceTag3Line } from 'react-icons/ri';
import { Link, useParams } from 'react-router-dom';

import { Collapsable } from '../components/Collapsable';
import { ListWithLoadMore, type ListWithLoadMoreProps } from '../components/ListWithLoadMore';
import { InCartButton } from '../components/edition/InCartButton';
import { TagsSelect } from '../components/edition/TagsSelect';
import { ToggleVerified } from '../components/edition/ToggleVerified';
import { EditionActionsTooltip } from '../components/edition/tooltips';
import { ItemDeleted } from '../components/items/ItemDeleted';
import { ItemIcon } from '../components/items/ItemIcon';
import { ItemCard } from '../components/items/card/ItemCard';
import { Sidebar } from '../components/navigation/Sidebar';
import { PdfViewer } from '../components/pdfViewer';
import {
  ITEM_TYPES,
  ITEM_TYPES_SET,
  ITEM_TYPE_LABELS_PLURAL,
  ITEM_TYPE_TO_COUNT_FIELD,
  ItemType,
} from '../core/consts';
import { useEditionContext } from '../core/edition';
import { NodeItem } from '../core/graphql';
import { useLoadItemData } from '../hooks/useItem';
import { useItemCounts } from '../hooks/useItemCounts';
import { getItemName } from '../utils/data';
import { ItemHistory } from '~/components/items/ItemHistory';
import { useAuthz } from '~/core/auth';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RelatedDefinition<T = any> = ListWithLoadMoreProps<T> & {
  title: ReactNode;
  type: ItemType;
  sortHint?: string;
};

export const ItemView: FC = () => {
  const check = useAuthz();
  const { enabled } = useEditionContext();
  const { id, type: inputType } = useParams();
  const itemType = useMemo(() => {
    if (!inputType) throw new Error(`Item type is missing.`);
    if (!ITEM_TYPES_SET.has(inputType)) throw new Error(`Type ${inputType} is not handled yet.`);
    return inputType as ItemType;
  }, [inputType]);
  const { loading, itemData, fetchRelations, relationSortHints } = useLoadItemData(itemType, id);
  const { loadingStatus: countLoadingStatus, itemCounts } = useItemCounts(itemType, id || '');

  const editionEnabled = useMemo(() => {
    return enabled && itemData && !itemData.deleted && check.canWrite;
  }, [enabled, itemData, check.canWrite]);

  const relatedItems = useMemo(
    () =>
      itemData
        ? ITEM_TYPES
            // For message page, don't display the message section
            // A messag can't be linked to an other message
            .filter((iType) => (itemType === 'message' ? iType !== 'message' : true))
            .flatMap((type) => {
              const countKey = ITEM_TYPE_TO_COUNT_FIELD[type];
              const total = itemCounts !== null ? itemCounts[countKey as keyof typeof itemCounts] : undefined;

              return [
                {
                  type,
                  title: (
                    <span className="fs-2">
                      <ItemIcon type={type} /> {ITEM_TYPE_LABELS_PLURAL[type]}{' '}
                      {countLoadingStatus.type === 'loading' && <Spinner className="spinner-border-sm" />}
                      {!isNil(total) && `(${total})`}
                    </span>
                  ),
                  total,
                  sortHint: relationSortHints.get(type),
                  fetch: fetchRelations.bind(null, type),
                  getItemKey: (data: NodeItem) => data.id,
                  renderItem: (data: NodeItem) => (
                    <div
                      className={cx(
                        'card-item mb-4',
                        type === 'message'
                          ? 'col-sm-6 col-md-6 col-lg-4 col-xl-3'
                          : 'col-sm-6 col-md-4 col-lg-3 col-xl-2',
                      )}
                    >
                      <ItemCard data={data} itemType={type} from={{ type: itemType, id: id! }} />
                    </div>
                  ),
                } as RelatedDefinition,
              ];
            })
        : [],
    [itemData, fetchRelations, itemCounts, relationSortHints, id, itemType, countLoadingStatus],
  );

  const name = itemData ? getItemName(itemData) : '';
  return (
    <>
      <Sidebar />
      {itemData && (
        <>
          <title>{`${itemType} - ${name}`}</title>
          <main className="p-4 py-5">
            <section className="mb-4">
              <h1 className="d-flex align-items-center gap-2">
                <span className="with-icon">
                  <ItemIcon type={itemType} /> {name}
                </span>
                {editionEnabled && (
                  <>
                    <InCartButton type={itemType} id={itemData.id} label={name} />
                    <EditionActionsTooltip itemType={itemType} id={itemData.id} label={name} />
                  </>
                )}
                <ItemDeleted item={itemData} />
              </h1>
              {'year' in itemData && <div className="text-muted">Dated to: {itemData.year}</div>}
              <ToggleVerified item={{ ...itemData, type: itemType }} />
            </section>

            <section className="mb-4">
              <h2 className="with-icon fw-medium mb-4">
                <RiPriceTag3Line /> Tags
              </h2>
              <TagsSelect item={{ ...itemData, type: itemType }} />
            </section>

            {relatedItems.map((related, index) => (
              <Collapsable
                key={index}
                title={related.title}
                className="mb-2 disabled"
                disabled={!isNil(related.total) ? related.total < 1 : false}
              >
                <div className="mb-3 d-flex justify-content-between">
                  <div className="d-flex gap-1">
                    {/* Its is disabled for country because : 
                    - we have a few number of countries which can be displayed here
                    - countries are higghly connected (more than 10k link) so the dashboard will not work due to the nested children limitation
                  */}
                    {related.type !== inputType && related.type !== 'country' && (
                      <Link
                        to={`/explore/${related.type}?${inputType}|values=${id}#result`}
                        className="btn btn-outline-dark"
                      >
                        View in explore page
                      </Link>
                    )}
                    {/* {editionEnabled && (
                    <button className="btn btn-purple-300 with-icon">
                      <RiAddCircleLine /> Add item
                    </button>
                  )} */}
                  </div>
                  <div className="d-flex gap-1 align-items-center">
                    {related.sortHint && (
                      <>
                        <RiListSettingsLine /> {related.sortHint}
                      </>
                    )}
                  </div>
                </div>
                <ListWithLoadMore className="row" {...omit(related, ['title', 'sortHint'])} />
              </Collapsable>
            ))}

            {itemData.__typename === 'Message' && (
              <section>
                <h2 className="with-icon fw-medium mb-4">
                  <RiFile3Line /> Source
                </h2>

                <section className="mb-3">
                  <h3 className="fs-6 fw-medium">Original document</h3>
                  <PdfViewer
                    className="w-100"
                    filepath={`${itemData.year}/${itemData.filename}`}
                    pageNumber={itemData.pageNumber}
                  />
                </section>

                <section className="mb-3">
                  <h3 className="fs-6 fw-medium">Extracted data</h3>
                  <article style={{ maxWidth: 580 }}>{itemData.message}</article>loadItemData
                </section>

                <section className="mb-3">
                  <h3 className="fs-6 fw-medium">Download sources</h3>
                  <div>
                    <button className="btn btn-dark me-2">Original document</button>
                    <button className="btn btn-dark me-2">Extracted data</button>
                    <button className="btn btn-dark me-2">Edited data</button>
                  </div>
                </section>
              </section>
            )}
            {itemData.__typename !== 'Message' &&
              'otherNames' in itemData &&
              itemData.otherNames &&
              itemData.otherNames.length > 1 && (
                <section>
                  <h2 className="with-icon fw-medium mb-4">
                    <RiFile3Line /> Source
                  </h2>

                  <section className="mb-3">
                    <h3 className="fs-6 fw-medium">Other names</h3>
                    <article style={{ maxWidth: 580 }}>{itemData.otherNames.join(', ')}</article>
                  </section>
                </section>
              )}

            {itemData.history && itemData.history.length > 0 && (
              <section>
                <h2 className="with-icon fw-medium mb-4">
                  <RiHistoryLine /> History
                </h2>
                <ItemHistory item={itemData} />
              </section>
            )}
          </main>
        </>
      )}

      {loading && <LoaderFill />}
    </>
  );
};
