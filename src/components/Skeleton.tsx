/* Reproduz a anatomia do embed: cabeçalho, mídia 4:5 e rodapé. */
export function EmbedSkeleton() {
  return (
    <div className="skeleton" aria-hidden="true" data-testid="embed-skeleton">
      <div className="skeleton__head">
        <span className="skeleton__block skeleton__avatar" />
        <span className="skeleton__block skeleton__line" />
      </div>
      <span className="skeleton__block skeleton__media" />
      <div className="skeleton__foot">
        <span className="skeleton__block skeleton__line" />
        <span className="skeleton__block skeleton__line skeleton__line--short" />
      </div>
    </div>
  );
}
