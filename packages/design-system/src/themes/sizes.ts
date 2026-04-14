import type { ResponsiveProperty } from '../helpers/handleResponsiveValues';

export interface Sizes {
  accordions: {
    S: string;
    M: string;
  };
  button: {
    S: ResponsiveProperty<string>;
    M: ResponsiveProperty<string>;
    L: ResponsiveProperty<string>;
  };
}
export const sizes: Sizes = {
  accordions: {
    S: `3rem`,
    M: `5.5rem`,
  },
  button: {
    S: {
      initial: `2.5rem`,
      medium: `2rem`,
    },
    M: {
      initial: `2.75rem`,
      medium: `2.25rem`,
    },
    L: {
      initial: `3rem`,
      medium: `2.5rem`,
    },
  },
};
