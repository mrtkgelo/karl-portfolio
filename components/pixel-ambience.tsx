type PixelVariant = "cloud" | "birds" | "fish" | "sky";
type PixelArt = Exclude<PixelVariant, "sky"> | "koi" | "shark";

const sprites: Record<PixelArt, string[]> = {
  cloud: [
    "................hhmmmm................",
    "..............hhsssssmmmm.............",
    "..........lllsssssssssssmmmm..........",
    "........llsssshhhhssssssssssmm........",
    ".....lllsssssssssssshhhhsssssssmm.....",
    "...lllssssssssssssssssssssssssssmmm...",
    "..llllssssssssssssssssssssssssssssmm..",
    "...llssssssssssssssssssssssssssssm...",
  ],
  birds: [
    ".........h............h.........",
    "......hhhshm........hmshhh......",
    "....hhssssshm......mhsssshh....",
    "...hssshhssshm....mhsshhsssh...",
    "..hsmss.....hsm..msh.....ssmsh..",
    ".dsmss........hmh........ssmsd.",
    "..wssm.........m.........mssw...",
    "...mssm......h...h......mssm...",
    "....hsm................ms.h....",
  ],
  fish: [
    "...................m................",
    "..................moo...............",
    ".................mooom..............",
    "..........tt....mssssm..............",
    ".....tttttttt...msssssm.............",
    "...tttttttttttmmsssssssm............",
    "..ttttttttttttmsssoossmmeeem........",
    ".tttttttttttttmsssssssmwwsm.........",
    "..ttttttttttttmsssossmssossm........",
    "...tttttttttttmossssomssssm.........",
    "......tttttttmssossssmooom..........",
    "..........tttmsssssssm..............",
    "............mosssooom...............",
    ".............mmmmm................",
  ],
  koi: [
    "...................m................",
    "..................mwm...............",
    ".................mwwwm..............",
    "..........tt....moooom..............",
    ".....tttttttt...moooom..............",
    "....tttttttttttmsssssm..............",
    "...tttttttttttmssrssssmeeem.........",
    "..tttttttttttmsssssoosswwwsm........",
    "...ttttttttttmsssoossssoossm........",
    ".....tttttttmssrssssrrrrsssm........",
    ".......tttttmsssssssssssssm.........",
    ".........ttmsooosssssooosm..........",
    "...........msssssssssssm............",
    "............mmmmmwmmmm..............",
  ],
  shark: [
    "..........................d.....................",
    ".........................ddd....................",
    ".......................ddbbddd..................",
    ".....................ddbbbbbbddd................",
    "..................dddbbbbbbbbbbddd..............",
    "..............dddbbbbbllllbbbbbbbbddd...........",
    "........ttt.ddbbbbbbllhhllbbbbbbbbbbddd.........",
    ".....ttttttdbbbbbbbbbllllbbbbbbbbbbbbbbddd......",
    "...ttttttttbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd...",
    ".ttttttttttbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.",
    "tttttttttttbbbbbbbbbbbbllllbbbbbbbbbbbbbbbbbbb.",
    "ttttttttttbbbbbbbbbblllllddbbbbbbbbeeeebbbbbb.",
    ".ttttttttbbbbbbbbbbbllddddllbbbbbbbwwwwbbbbb...",
    "..ttttttbbbbbbbbbbbllllllllbbbbbbbbbbbbbbdd...",
    "...ttttbbbbbbbbbbbbbbbbbbbbbllllbbbbbbdd......",
    ".....ttdbbbbbbbbbbbbbbbbbbbllllbbdddd.........",
    "......ddbbbbbbbbbbbbbbbbbdddddd................",
    "........dddddddddddddddd.......................",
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
    h: "var(--pixel-highlight)",
    l: "var(--pixel-light)",
    b: "var(--pixel-blue)",
    o: "var(--pixel-orange)",
    r: "var(--pixel-red)",
  };
  const cells = rows.flatMap((row, y) =>
    [...row].flatMap((pixel, x) =>
      pixel === "." ? [] : [{ pixel, x, y }],
    ),
  );
  const tail = variant === "fish" || variant === "koi" || variant === "shark";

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

function PixelAmbienceLayer({
  variant,
}: {
  variant: Exclude<PixelVariant, "sky">;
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
              variant === "fish"
                ? index % 3 === 1
                  ? "shark"
                  : index % 3 === 2
                    ? "koi"
                    : "fish"
                : variant
            }
          />
        </span>
      ))}
    </div>
  );
}

export default function PixelAmbience({
  variant,
}: {
  variant: PixelVariant;
}) {
  if (variant === "sky") {
    return (
      <>
        <PixelAmbienceLayer variant="cloud" />
        <PixelAmbienceLayer variant="birds" />
      </>
    );
  }

  return <PixelAmbienceLayer variant={variant} />;
}
