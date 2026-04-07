import product from './product';

export default function Image() {
  return (
    <CardImageWrapper>
      <img src={product.image} alt={product.name} className="card-img-top product-image" />
    </CardImageWrapper>
  );
}

function CardImageWrapper({ children }) {
  return <div className="image-wrapper">{children}</div>;
}
