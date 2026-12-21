import { LightningElement } from 'lwc';
import bmiBackgroundImage from '@salesforce/resourceUrl/bmiBackgroundImage';


export default class BmiCalculator extends LightningElement {
  bmiUrl = bmiBackgroundImage;
  height= '';
  weight = '';
  bmiValue = '';
  result ='';

  inputHandler(event){
      console.log(event)
      const {name, value} = event.target;
      if(name === 'height'){
        this.height = value
      }
      if(name === 'weight'){
        this.weight = value
      }
  }  
  submitHandler(event){
    event.preventDefault();
    this.calculate();
  }
  calculate(){
    let height = Number(this.height)/100;
    let bmi = Number(this.weight)/ (height * height);
    console.log("bmi "+ bmi)
    this.bmiValue = Number(bmi.toFixed(2));

    if(this.bmiValue < 18.5){
      this.result = "Underweight"
    }else if(this.bmiValue >= 18.5 && this.bmiValue < 25){
      this.result = "Healthy"
    }else if(this.bmiValue >= 25 && this.bmiValue < 30){
      this.result = "Overweight"
    }else{
      this.result = 'Obese'
    }
    console.log("your bmi is" + this.result)
  }

  recalculateHandler(){
      this.height= '';
      this.weight = '';
      this.bmiValue = '';
      this.result ='';
  }

}