declare module '@react-navigation/native' {
  import type { NavigationProp } from '@react-navigation/core';

  export function useNavigation<
    ParamList extends Record<string, object | undefined> = Record<
      string,
      object | undefined
    >,
  >(): NavigationProp<ParamList>;
}
