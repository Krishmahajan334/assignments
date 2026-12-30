const Product = ({ id, name, price, children }) => {
  const divStyle = { border: '2px solid black', display: 'inline-block', margin: '8px', padding: '8px' }
  return <div style={divStyle}>
    <h4>{name}</h4>
    <p style={{ fontWeight: 'bold' }}>id: {id}</p>
    <p>price: Rs. {price}/-</p>
    <div>
      {children}
    </div>
  </div>
}

export default Product

