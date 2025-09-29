export const Fonts = {
  InterBold: 'Inter-Bold',
  InterMedium: 'Inter-Medium',
  InterRegular: 'Inter-Regular',
  InterSemiBold: 'Inter-SemiBold',
  SpaceGroteskBold: 'SpaceGrotesk-Bold',
  SpaceGroteskMedium: 'SpaceGrotesk-Medium',
  SpaceGroteskRegular: 'SpaceGrotesk-Regular',
  SpaceGroteskSemiBold: 'SpaceGrotesk-SemiBold',
} as const;

export type Fonts = typeof Fonts;

export default Fonts