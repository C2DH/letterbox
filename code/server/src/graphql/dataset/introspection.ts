import { getOperationAST, Kind, parse, type SelectionSetNode } from 'graphql';

export function isIntrospectionQuery(query: unknown, operationName: unknown): boolean {
  if (typeof query !== 'string' || (operationName != null && typeof operationName !== 'string')) return false;

  try {
    const document = parse(query);
    const operation = getOperationAST(document, operationName as string | undefined);
    if (!operation || operation.operation !== 'query') return false;

    const fragments = new Map(
      document.definitions
        .filter((definition) => definition.kind === Kind.FRAGMENT_DEFINITION)
        .map((fragment) => [fragment.name.value, fragment.selectionSet]),
    );

    function isIntrospectionSelection(selectionSet: SelectionSetNode, visited: Set<string>): boolean {
      return selectionSet.selections.every((selection) => {
        if (selection.kind === Kind.FIELD) return ['__schema', '__type', '__typename'].includes(selection.name.value);
        if (selection.kind === Kind.INLINE_FRAGMENT) return isIntrospectionSelection(selection.selectionSet, visited);
        const name = selection.name.value;
        const fragment = fragments.get(name);
        if (!fragment || visited.has(name)) return false;
        return isIntrospectionSelection(fragment, new Set([...visited, name]));
      });
    }

    return isIntrospectionSelection(operation.selectionSet, new Set());
  } catch {
    return false;
  }
}