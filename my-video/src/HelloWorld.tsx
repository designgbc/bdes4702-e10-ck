import { StrikeThroughText } from "./strike-through.element";
import { Tear } from "./tear.element";
import {
  AbsoluteFill,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type HelloWorldProps = {
  readonly titleText?: string;
  readonly titleColor?: string;
};

export const HelloWorld: React.FC<HelloWorldProps> = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cubeSize = 180;
  const faceOffset = cubeSize / 2;
  const ballSize = 220;
  const floorY = 890;
  const cubeProgress = interpolate(progress, [0, 0.55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cubeX = interpolate(cubeProgress, [0, 1], [-cubeSize, 1920 + cubeSize]);
  const ballX = interpolate(progress, [0, 1], [-ballSize, 1920]);
  const bounceHeights = [580, 390, 260, 175, 115, 75, 48, 30];
  const bounceDurations = bounceHeights.map(Math.sqrt);
  const totalBounceDuration = bounceDurations.reduce(
    (total, duration) => total + duration,
    0,
  );
  const bounceTime = progress * totalBounceDuration;
  let bounceStart = 0;
  let bounceIndex = 0;
  while (
    bounceIndex < bounceDurations.length - 1 &&
    bounceTime >= bounceStart + bounceDurations[bounceIndex]
  ) {
    bounceStart += bounceDurations[bounceIndex];
    bounceIndex++;
  }
  const bounceProgress =
    (bounceTime - bounceStart) / bounceDurations[bounceIndex];
  const bounceHeight =
    4 *
    bounceHeights[bounceIndex] *
    bounceProgress *
    (1 - bounceProgress);
  const ballY = floorY - ballSize - bounceHeight;
  const ballShadowWidth = interpolate(
    bounceHeight,
    [0, bounceHeights[0]],
    [ballSize, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const ballShadowOpacity = interpolate(
    bounceHeight,
    [0, bounceHeights[0]],
    [0.24, 0.06],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const faceStyle: React.CSSProperties = {
    position: "absolute",
    width: cubeSize,
    height: cubeSize,
    left: 0,
    top: 0,
    border: "2px solid rgba(255, 255, 255, 0.35)",
    boxSizing: "border-box",
    backfaceVisibility: "hidden",
  };

  return (
    <>
      <AbsoluteFill style={{ backgroundColor: "#f7f1e8" }}>
        <Tear
          durationInFrames={45}
          name="Tear apart"
          style={{
            width: 1280,
            height: 720,
            position: "absolute",
            translate: "320px 180px"
          }}
        />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: floorY,
              height: 6,
              backgroundColor: "#262626",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: cubeSize * 0.9,
              height: 22,
              left: 0,
              top: 0,
              borderRadius: "50%",
              backgroundColor: "rgba(38, 38, 38, 0.2)",
              filter: "blur(10px)",
              translate: `${cubeX + cubeSize * 0.05}px ${floorY - 11}px`,
            }}
          />
          <Interactive.Div
            name="Blue spinning cube"
            style={{
              position: "absolute",
              width: cubeSize,
              height: cubeSize,
              left: 0,
              top: 0,
              perspective: 800,
              translate: `${cubeX}px ${floorY - cubeSize}px`,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                transformStyle: "preserve-3d",
                rotate: `x ${interpolate(cubeProgress, [0, 1], [0, 360])}deg`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  transformStyle: "preserve-3d",
                  rotate: `y ${interpolate(cubeProgress, [0, 1], [0, 720])}deg`,
                }}
              >
                <div
                  style={{
                    ...faceStyle,
                    backgroundColor: "#2389ff",
                    transform: `translateZ(${faceOffset}px)`,
                  }}
                />
                <div
                  style={{
                    ...faceStyle,
                    backgroundColor: "#1262d5",
                    transform: `rotateY(180deg) translateZ(${faceOffset}px)`,
                  }}
                />
                <div
                  style={{
                    ...faceStyle,
                    backgroundColor: "#4a9cff",
                    transform: `rotateY(90deg) translateZ(${faceOffset}px)`,
                  }}
                />
                <div
                  style={{
                    ...faceStyle,
                    backgroundColor: "#1558bb",
                    transform: `rotateY(-90deg) translateZ(${faceOffset}px)`,
                  }}
                />
                <div
                  style={{
                    ...faceStyle,
                    backgroundColor: "#73b5ff",
                    transform: `rotateX(90deg) translateZ(${faceOffset}px)`,
                  }}
                />
                <div
                  style={{
                    ...faceStyle,
                    backgroundColor: "#0f4ca8",
                    transform: `rotateX(-90deg) translateZ(${faceOffset}px)`,
                  }}
                />
              </div>
            </div>
          </Interactive.Div>
          <div
            style={{
              position: "absolute",
              width: ballShadowWidth,
              height: 24,
              left: 0,
              top: 0,
              borderRadius: "50%",
              backgroundColor: `rgba(38, 38, 38, ${ballShadowOpacity})`,
              filter: "blur(10px)",
              translate: `${ballX + (ballSize - ballShadowWidth) / 2}px ${floorY - 12}px`,
            }}
          />
          <Interactive.Div
            name="Red bouncing ball"
            style={{
              position: "absolute",
              width: ballSize,
              height: ballSize,
              left: 0,
              top: 0,
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 32% 28%, #ff7a70 0%, #ef2b24 48%, #b50d08 100%)",
              translate: `${ballX}px ${ballY}px`,
            }}
          />
      </AbsoluteFill>
      <StrikeThroughText
        durationInFrames={120}
        name="Strike Through"
        from={49}
        style={{
          width: 900,
          height: 220,
          position: "absolute",
          translate: "510px 430px"
        }}
      />
    </>
  );
};
