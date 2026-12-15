import { useEffect, useState } from 'react';

const SIZE = 64;

const rnd = (max: number) => Math.floor(Math.random() * Math.max(1, max));

type CellProps = { cols: number; rows: number; delay: number };

/** Ein aufleuchtendes Rasterfeld. Nach jedem Durchlauf springt es auf ein neues Feld. */
function Cell({ cols, rows, delay }: CellProps) {
  const [pos, setPos] = useState(() => ({ c: rnd(cols), r: rnd(rows) }));
  return (
    <div
      className="cell"
      style={{ left: pos.c * SIZE + 1, top: pos.r * SIZE + 1, animationDelay: `${delay}s` }}
      onAnimationIteration={() => setPos({ c: rnd(cols), r: rnd(rows) })}
    />
  );
}

export default function GridBackground() {
  const [dim, setDim] = useState({ cols: 24, rows: 14 });

  useEffect(() => {
    const update = () =>
      setDim({
        cols: Math.ceil(window.innerWidth / SIZE),
        rows: Math.ceil(window.innerHeight / SIZE),
      });
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const count = Math.max(6, Math.round((dim.cols * dim.rows) / 22));

  return (
    <div className="bg" aria-hidden="true">
      <div className="grid" />
      <div className="sweep" />
      <div className="sweep sweep2" />
      {Array.from({ length: count }, (_, i) => (
        <Cell key={i} cols={dim.cols} rows={dim.rows} delay={-(i * 1.37) % 7} />
      ))}
      <div className="veil" />
    </div>
  );
}
