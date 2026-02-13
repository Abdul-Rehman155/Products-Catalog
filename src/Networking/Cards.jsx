import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

function BasicExample({ image, category, title, description, price, rate }) {
  return (
    <Card style={{ width: "400px",height:"450px", border:'none', boxShadow:'0 2px 13px rgb(236,204,146'}}>
      <Card.Body>
        <Card.Img 
          variant="top"
          src={image}
          alt={title}
          style={{ height: "280px" }}
        />

        <Card.Title>
          {(() => {
            const combined = `${title}${
              title && category ? " | " : ""
            }${category}`;
            return combined.length > 55
              ? combined.slice(0, 55) + "..."
              : combined;
          })()}
        </Card.Title>

        <Card.Text>
          <strong>About Product :</strong>{" "}
          {description.length > 50
            ? description.slice(0, 50) + "..."
            : description}
        </Card.Text>

        <Card.Text>
          <strong>Price:</strong> ₹{price}{" "}
          {/* <span style={{ color: "#999", margin: "0 6px" }}>|</span>{" "} */}
          <strong>Rating:</strong> {rate}
        </Card.Text>

        {/* <Button variant="primary">Go somewhere</Button> */}
      </Card.Body>
    </Card>
  );
}

export default BasicExample;
