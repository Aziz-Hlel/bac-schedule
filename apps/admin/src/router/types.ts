import type { ParseKeys } from 'i18next';
import type { ComponentType } from 'react';
import type { Params, UIMatch } from 'react-router';

/** A `sidebar` namespace key for a static label, or a component for labels that need data (e.g. an entity's name from `params`). */
export type BreadcrumbLabel = ParseKeys<'sidebar'> | ComponentType<{ params: Params }>;

/** Metadata attached to a route through its `handle`, read by the layout with `useMatches()`. */
export interface RouteHandle {
  breadcrumb?: BreadcrumbLabel;
  hideHeader?: boolean;
}

export type AppMatch = UIMatch<unknown, RouteHandle | undefined>;
