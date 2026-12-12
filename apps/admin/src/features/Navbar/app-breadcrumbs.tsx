import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import type { AppMatch, BreadcrumbLabel } from '@/router/types';
import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, type Params } from 'react-router';

type BreadcrumbMatch = AppMatch & { handle: { breadcrumb: BreadcrumbLabel } };

export const getBreadcrumbMatches = (matches: AppMatch[]): BreadcrumbMatch[] =>
  matches.filter((match): match is BreadcrumbMatch => Boolean(match.handle?.breadcrumb));

const CrumbLabel = ({ label, params }: { label: BreadcrumbLabel; params: Params }) => {
  const { t } = useTranslation('sidebar');
  if (typeof label === 'string') return t(label);
  const Label = label;
  return <Label params={params} />;
};

export const AppBreadcrumbs = ({ matches }: { matches: AppMatch[] }) => {
  const crumbs = getBreadcrumbMatches(matches);

  if (crumbs.length === 0) return null;

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {crumbs.map((match, index) => {
          const isLast = index === crumbs.length - 1;
          const label = <CrumbLabel label={match.handle.breadcrumb} params={match.params} />;

          return (
            <Fragment key={match.id}>
              {isLast ? (
                <BreadcrumbItem>
                  <BreadcrumbPage>{label}</BreadcrumbPage>
                </BreadcrumbItem>
              ) : (
                <>
                  <BreadcrumbItem className='hidden md:block'>
                    <BreadcrumbLink asChild>
                      <Link to={match.pathname}>{label}</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator className='hidden md:block' />
                </>
              )}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
};
