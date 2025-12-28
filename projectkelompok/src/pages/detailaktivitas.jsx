import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/navbar";
import "./css/detailaktivitas.css";

const DetailAktivitas = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/api/aktivitas/aktivitas/${id}`)
      .then((res) => res.json())
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  return (
    <>
      <Navbar />

      <div className="detail-wrapper">
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="detail-card">
            <h1 className="detail-title">{data.judul}</h1>
            <p className="detail-desc">{data.deskripsi}</p>
          </div>
        )}
      </div>
    </>
  );
};

export default DetailAktivitas;
