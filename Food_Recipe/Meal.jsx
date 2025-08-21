import React, { useEffect, useState } from "react";
import './Meal.css'

const Meal = () => {
  const [mealData, setMealData] = useState([]);
  const [area, setArea] = useState("Indian");
  const [inputData, setInputData] = useState('');

  useEffect(() => {
    const fetchDataFromApi = async () => {
      try {
        const api = await fetch(
          `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
        );
        const data = await api.json();
        console.log(data.meals);
        setMealData(data.meals);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchDataFromApi();
  }, [area]);  

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const api = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${inputData}`
      );
      const data = await api.json();
      console.log("search data = ", data.meals);
      setMealData(data.meals); // ✅ update UI with search results
    } catch (error) {
      console.error("Error searching:", error);
    }
  };

  return (
    <>
      <h2 style={{ textAlign: "center", color:'white', marginTop: "20px" }}>🍁 Meals</h2>
      
      {/* Center buttons */}
      <div className="d-flex justify-content-center flex-wrap my-3">
        <button onClick={() => setArea("Indian")} className="btn btn-primary mx-2">Indian</button>
        <button onClick={() => setArea("Chinese")} className="btn btn-secondary mx-2">Chinese</button>
        <button onClick={() => setArea("Canadian")} className="btn btn-success mx-2">Canadian</button>
        <button onClick={() => setArea("American")} className="btn btn-danger mx-2">American</button>
        <button onClick={() => setArea("British")} className="btn btn-info mx-2">British</button>
        <button onClick={() => setArea("Russian")} className="btn btn-dark mx-2">Russian</button>
      </div>

      {/* Search Box */}
      <form onSubmit={submitHandler} className="mx-auto text-center my-3">
        <input 
          type="text"
          value={inputData}
          onChange={(e) => setInputData(e.target.value)}
          placeholder="Search meals..."
        />
      </form>

      {/* Meals Grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
          marginTop: "20px",
        }}
      >
        {mealData?.map((data) => (
          <div
            key={data.idMeal}
            style={{
              textAlign: "center",
              padding: "10px",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              backgroundColor: "#f9f9f9",
              transition: "0.3s",
            }}
          >
            <img
              src={data.strMealThumb}
              alt={data.strMeal}
              style={{
                width: "220px",
                borderRadius: "10px",
                border: "1px solid blue",
              }}
            />
            <h3
              style={{
                marginTop: "10px",
                fontSize: "18px",
                fontWeight: "bold",
                color: "#333",
                backgroundColor: "#f0f8ff",
                padding: "8px 12px",
                borderRadius: "8px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              }}
            >
              {data.strMeal}
            </h3>
          </div>
        ))}
      </div>
    </>
  );
};

export default Meal;
