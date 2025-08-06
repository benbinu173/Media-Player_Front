import React from "react";
import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import TextPressure from "./TextPressure";

function Header() {
  return (
    <>
     <Navbar className="bg-body-tertiary" style={{ height: "80px" }}>
        <Container>
          <Navbar.Brand href="#home" className="d-flex align-items-center">
            <PlayCircleIcon
              sx={{ fontSize: 40, marginRight: 1, color: "#FFD700" }}
            />
            <div style={{ position: "relative", color: "black" }}>
              <TextPressure
                text="Media Player"
                flex={true}
                alpha={false}
                stroke={false}
                width={true}
                weight={true}
                italic={true}
                textColor="#000000"
                strokeColor="#ff0000"
                minFontSize={36}
              />
            </div>
          </Navbar.Brand>
        </Container>
      </Navbar>
    </>
  );
}

export default Header;
