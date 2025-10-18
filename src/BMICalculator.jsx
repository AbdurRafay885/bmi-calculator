import React, { useState }  from 'react'
import "./BMICalculator.css";

function BMICalculator() {

  const [ weight, setWeight ] = useState("");
  const [ height, setHeight ] = useState("");
  const [ bmi, setbmi ] = useState(null);
  const [ category, setCategory ] = useState("");

  const calculateBMI = () =>
  {
     if (height && weight)
     {
       const heightInMeters = height/100;
       const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);
       setbmi(bmi);

       if (bmi < 18.5)
       {
         setCategory("UnderWeight");
       }

       else if (bmi >= 18.5 && bmi <= 24.9)
       {
         setCategory("Standard/Normal Weight");
       }

       else if (bmi >= 25 && bmi <= 29.9)
       {
         setCategory("OverWeight");
       }

       else
       {
         setCategory("Obese");
       }

     }  
  }

  return (
    <div className="bmi-card">
       
        <h2>BMI Calculator</h2>

        <div className="input-group">
            <label>Weight (kg)</label>
            <input type="number" value={weight} placeholder='Enter Your Weight in Kilograms' onChange={(e) => setWeight(e.target.value)}/>
        </div>

        <div className="input-group">
            <label>Height (cm)</label>
            <input type="number" value={height} placeholder='Enter Your Height in Centimeters' onChange={(e) => setHeight(e.target.value)}/>
        </div>

        <button className='btn-calculator' onClick={calculateBMI}>Calculate Your BMI</button>
        {
            bmi &&
            (
                <div className="result">
                <h3>Your BMI: {bmi}</h3>
                <h4>Category: {category}</h4>
                </div>
            )
        }

    </div>
  )
}

export default BMICalculator
