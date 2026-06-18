declare module '@react-navigation/native' {
  import type { NavigationProp, RouteProp } from '@react-navigation/core';

  export function useNavigation<
    ParamList extends Record<string, object | undefined> = Record<
      string,
      object | undefined
    >,
  >(): NavigationProp<ParamList>;

  export function useRoute<
    ParamList extends Record<string, object | undefined> = Record<
      string,
      object | undefined
    >,
    RouteName extends keyof ParamList = keyof ParamList,
  >(): RouteProp<ParamList, RouteName>;
}
