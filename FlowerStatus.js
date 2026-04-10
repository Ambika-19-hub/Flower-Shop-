import React from "react";

function FlowerStatus(props) {
  const validStatuses = ["Available", "Sold"];

  const isValidStatus = validStatuses.includes(props.status);

  const cardStyle = {
    border: "2px solid #e84393",
    borderRadius: "10px",
    padding: "16px",
    marginBottom: "20px",
    width: "300px",
    backgroundColor: "#fff0f6",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    fontFamily: "Arial"
  };

  const headingStyle = {
    color: "#e84393",
    marginBottom: "12px"
  };

  const statusStyle = {
    color: props.status === "Available" ? "green" : "orange",
    fontWeight: "bold"
  };

  const errorStyle = {
    color: "white",
    backgroundColor: "#c0392b",
    padding: "10px",
    borderRadius: "6px",
    fontWeight: "bold",
    marginTop: "10px"
  };

  return (
    <div style={cardStyle}>
      <h3 style={headingStyle}>{props.name}</h3>

      {isValidStatus ? (
        <p>
          <b>Status: </b>
          <span style={statusStyle}>{props.status}</span>
        </p>
      ) : (
        <div style={errorStyle}>Invalid status received</div>
      )}
    </div>
  );
}

export default FlowerStatus;