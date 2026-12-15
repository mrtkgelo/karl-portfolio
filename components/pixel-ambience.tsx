type PixelVariant = "cloud" | "birds" | "fish";
type PixelArt = PixelVariant | "shark";

const sprites: Record<PixelArt, string[]> = {
  cloud: [
    "...............ssss...............",
    ".............ssssssss.............",
    "..........ssssssssssssss...........",
    "........ssssssssssssssssss..........",
    ".....ssssssssssssssssssssssss.......",
    "...ssssssssssssssssssssssssssssss....",
  ],
  birds: [
    "........s..............s........",
    ".......sms............sms.......",
    "......smssm..........smssm......",
    ".....sm...sm........sm...sm.....",
    "....sm.....sm......sm.....sm....",
    "...sm.......sm....sm.......sm...",
    "..sm.........sm..sm.........sm..",
    ".sm...........smm...........sm.",
  ],
  fish: [
    "................d.................",
    "...............mmm................",
    "..............msssm...............",
    ".........m...msssssm...............",
    ".....tt..mssssssssssm..............",
    "...tttttmsssssssssssssm............",
    "ttttttttmsssssssssssssssssm.........",
    "ttttttttmsssssddssssssssssssm.......",
    "ttttttttmssssssssssssssssssseem.....",
    "ttttttttmssssssswwssssssssssssm.....",
    "...tttttmsssssssssssssssssssm........",
    ".....tt..mssssssssssssssm............",
    ".........m...mssssssm................",
    "............mmmmmmm..................",
  ],
  shark: [
    "......................d............................",
    ".....................mmm...........................",
    "....................msssm..........................",
    "...................msssssm.........................",
    "..............m...msssssssm........................",
    "........ttt...mssssssssssssm.......................",
    "...tttttttm..msssssssssssssssm.....................",
    "tttttttttm.mssssssssssssssssssm....................",
    "tttttttttmssssssssssssssssssssssmm.................",
    "tttttttttmssssssssssssssssssssssssssmm.............",
    "tttttttttmssssssssssssssssssssssssssssssm..........",
    "tttttttttmssssssssssssddddssssssssssssssseem.......",
    "tttttttttmsssssssssssssswwssssssssssssssssssm......",
    "tttttttttmsssssssssssssssssssssssssssssssssssmm....",
    "....tttttm...msssssssssssssssssssssssm..............",
    "......tt.....msssssssssssssssssssssm................",
    "..............mssssssssssm..........................",
    "...............mmmmmmmm.............................",
  ],
};

function PixelSprite({ variant }: { variant: PixelArt }) {
  const rows = sprites[variant];
  const width = Math.max(...rows.map((row) => row.length));
  const colors: Record<string, string> = {
    s: "var(--pixel-sage)",
    m: "var(--pixel-moss)",
    d: "var(--pixel-sand)",
    t: "var(--pixel-tail)",
    w: "var(--pixel-tooth)",
    e: "var(--pixel-eye)",
  };
  const cells = rows.flatMap((row, y) =>
    [...row].flatMap((pixel, x) =>
      pixel === "." ? [] : [{ pixel, x, y }],
    ),
  );
  const tail = variant === "fish" || variant === "shark";

  return (
    <svg
      aria-hidden="true"
      className={`pixel-sprite-art pixel-sprite-art--${variant}`}
      viewBox={`0 0 ${width} ${rows.length}`}
      preserveAspectRatio="none"
    >
      {tail && (
        <g className="pixel-animal-tail">
          {cells
            .filter(({ pixel }) => pixel === "t")
            .map(({ pixel, x, y }) => (
              <rect
                fill={colors[pixel]}
                height="1"
                key={`${x}-${y}`}
                width="1"
                x={x}
                y={y}
              />
            ))}
        </g>
      )}
      {cells
        .filter(({ pixel }) => !tail || pixel !== "t")
        .map(({ pixel, x, y }) => (
          <rect
            fill={colors[pixel]}
            height="1"
            key={`${x}-${y}`}
            width="1"
            x={x}
            y={y}
          />
        ))}
    </svg>
  );
}

export default function PixelAmbience({
  variant,
}: {
  variant: PixelVariant;
}) {
  const copies = 6;

  return (
    <div
      aria-hidden="true"
      className={`pixel-ambience pixel-ambience--${variant}`}
    >
      {Array.from({ length: copies }, (_, index) => (
        <span
          className={`pixel-sprite pixel-sprite--${index + 1}`}
          key={`${variant}-${index}`}
        >
          <PixelSprite
            variant={
              variant === "fish" && index % 2 === 1 ? "shark" : variant
            }
          />
        </span>
      ))}
    </div>
  );
}
