import type { CompanyStatus, OwnershipType, Prisma } from '@prisma/client';

// Narrow corrections for already-seeded deployments. This does not overwrite
// Postgres or reset research. Keep filters and public records consistent.
const updates = {
  groww: { ownershipType: 'PUBLIC' as OwnershipType, description: 'Indian brokerage and investing platform. Its parent, Billionbrains Garage Ventures, listed in November 2025.' },
  wework: { companyStatus: 'ACTIVE' as CompanyStatus, description: 'Flexible workspace provider that continued operating after its court-confirmed restructuring.' },
};

export function reviewedProfile<T extends { slug:string; companyStatus:CompanyStatus; ownershipType?:OwnershipType; description?:string|null }>(c:T): T {
  if (!Object.hasOwn(updates,c.slug)) return c;
  return {...c,...updates[c.slug as keyof typeof updates]};
}

export function statusWhere(status: CompanyStatus): Prisma.CompanyWhereInput {
  return { OR:[{companyStatus:status, slug:{not:'wework'}}, ...(status === 'ACTIVE' ? [{slug:'wework'}] : [])] };
}
export function ownershipWhere(ownership: OwnershipType): Prisma.CompanyWhereInput {
  return { OR:[{ownershipType:ownership, slug:{not:'groww'}}, ...(ownership === 'PUBLIC' ? [{slug:'groww'}] : [])] };
}
