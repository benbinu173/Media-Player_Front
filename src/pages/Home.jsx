import React, { useRef, useState } from "react";
import Add from "../components/Add";
import { Link } from "react-router-dom";
import AllVideos from "../components/AllVideos";
import Categories from "../components/Categories";
import VariableProximity from "../components/VariableProximity";

function Home() {

  const [addStatus , setAddStatus] = useState(null); 
  const containerRef = useRef(null);
  return (
    <>
      <div className="text-white container mt-5 d-flex justify-content-between">
        <Add setAddStatus={setAddStatus} />
        <Link to="/watch-history" className="text-decoration-none text-white">
          <div ref={containerRef} style={{ position: "relative" }}>
            <VariableProximity
              label={"WATCH HISTORY"}
              className={"variable-proximity-demo"}
              fromFontVariationSettings="'wght' 400, 'opsz' 9"
              toFontVariationSettings="'wght' 1000, 'opsz' 40"
              containerRef={containerRef}
              radius={100}
              falloff="linear"
            />
          </div>
        </Link>
      </div>

      <div className="container mt-5">
         {/* Content Gallery Section */}
        <div className="row mb-5">
          <div className="col-12">
            <AllVideos addStatus={addStatus} />
          </div>
        </div>

        {/* Categories Section */}
        <div className="row">
          <div className="col-12">
            <Categories />
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
