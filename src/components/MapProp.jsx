const MAP_BASE_WIDTH = 1600;

export default function MapProp({ prop }) {
  if (!prop?.image) return null;

  const {
    x,
    y,
    width,
    z,
    rotate = 0,
    opacity = 1,
    scale = 1,
    extraTranslateX = 0,
    extraTranslateY = 0,
    transition = "opacity 360ms ease",
  } = prop;

  return (
    <div
      className="map-prop-anchor"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${(width / MAP_BASE_WIDTH) * 100}%`,
        zIndex: z || 3,
        opacity,
        transition,
        transform: `translate(-50%, -50%) translate(${extraTranslateX}px, ${extraTranslateY}px) rotate(${rotate}deg) scale(${scale})`,
      }}
    >
      <img src={prop.image} alt="" className="map-prop" draggable="false" />
    </div>
  );
}