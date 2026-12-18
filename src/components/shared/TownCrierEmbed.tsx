interface TownCrierEmbedProps {
  variant: 'light' | 'dark';
}

export function TownCrierEmbed({ variant }: TownCrierEmbedProps) {
  const gongKey =
    process.env.NEXT_PUBLIC_TOWN_CRIER_KEY ||
    'midas_pk_1f4f7cd426136665f5c292997fda16c294c247c3';
  const gongSlug = process.env.NEXT_PUBLIC_TOWN_CRIER_GONG || 'clean-culture';

  return (
    <div
      suppressHydrationWarning
      data-town-crier-embed=""
      data-key={gongKey}
      data-gong={gongSlug}
      data-layout="card"
      data-theme-mode="custom"
      data-accent="green"
      data-bg={variant === 'dark' ? '#0B0F17' : '#FFFFFF'}
      data-text={variant}
      data-show-count="true"
    />
  );
}

export function TownCrierModalTrigger({
  label = 'Subscribe to Clean Culture Weekly',
  className = 'btn btn-outline-dark-cta',
}: {
  label?: string;
  className?: string;
}) {
  const gongKey =
    process.env.NEXT_PUBLIC_TOWN_CRIER_KEY ||
    'midas_pk_1f4f7cd426136665f5c292997fda16c294c247c3';
  const gongSlug = process.env.NEXT_PUBLIC_TOWN_CRIER_GONG || 'clean-culture';

  return (
    <button
      type="button"
      className={className}
      data-town-crier-modal=""
      data-key={gongKey}
      data-gong={gongSlug}
      data-fields="email,name,cadence"
      data-theme-mode="custom"
      data-accent="green"
      data-bg="#FFFFFF"
      data-text="dark"
      data-progressive-steps="true"
    >
      {label}
    </button>
  );
}