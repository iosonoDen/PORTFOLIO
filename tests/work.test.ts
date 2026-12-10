import { describe, expect, it } from 'vitest';

import { caseStudies, getCaseStudy } from '../content/work';

describe('case studies', () => {
  it('use unique, URL-safe ids for their detail pages', () => {
    const ids = caseStudies.map((study) => study.id);

    expect(new Set(ids).size).toBe(ids.length);
    ids.forEach((id) => expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });

  it.each(caseStudies)('$title has detail content', (study) => {
    expect(study.tagline).not.toBe('');
    expect(study.overview.length).toBeGreaterThan(0);
    expect(study.features.length).toBeGreaterThan(0);
    expect(study.stack.length).toBeGreaterThan(0);
  });

  it('finds a case study by id', () => {
    expect(getCaseStudy('marvelist')?.title).toBe('MARVELIST');
    expect(getCaseStudy('missing')).toBeUndefined();
  });
});
