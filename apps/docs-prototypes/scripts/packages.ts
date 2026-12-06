// The two locally generated packages shared by every design alternative.
export const prototypePackages = [
  {
    slug: 'react-utils',
    label: 'React utilities',
    description:
      'Reusable React patterns, component logic, and hooks. Ready for your next project.',
    example: 'useElementSize',
    exampleDescription: 'Track an element’s dimensions as it resizes.',
    referenceLabel: 'HOOK REFERENCE',
  },
  {
    slug: 'utils',
    label: 'Utilities',
    description: 'Framework-agnostic building blocks for common logic across projects.',
    example: 'clamp',
    exampleDescription: 'Constrain a number to a minimum and maximum.',
    referenceLabel: 'FUNCTION REFERENCE',
  },
] as const

export type PrototypePackage = (typeof prototypePackages)[number]
