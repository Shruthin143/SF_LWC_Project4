import { LightningElement } from 'lwc';
import {countryCodeList} from 'c/countryCodeList';
import currencyConverterAssets from '@salesforce/resourceUrl/currencyConverterAssets';

export default class CurrencyConverter extends LightningElement {
    currencyImage = currencyConverterAssets + '/currencyConverterAssets/currency.svg';
    countryList = countryCodeList;
    countryFrom="USD";
    countryTo="EUR";
    amount;
    result;
    error;
    handleChange(event){
        const {name, value} = event.target;
        this[name] = value; 
         //ideally we can check if name is either countryFrom or countryTo and then assign value to it. 
        //But here we are using dynamic property assignment which is a good practice to avoid writing multiple 
        // if conditions and remember this is a class and an object so we can use this[name] 
        // to assign value to the property with the name stored in the variable name.
    }

    submitHandler(event){
        event.preventDefault();
        this.convert();
    }

   async convert(){
        const API_URL= `https://v6.exchangerate-api.com/v6/82a9cc33b7a4bee2e3c0de4e/pair/${this.countryFrom}/${this.countryTo}/${this.amount}`;
        // const API_URL= `https://v6.exchangerate-api.com/v6/82a9cc33b7a4bee2e3c0de4e/pair/${this.countryFrom}/${this.countryTo}/100`;
        console.log('API_URL: ', API_URL);
        try{
            const jsonData =await fetch(API_URL)
            const data = await jsonData.json();
            this.result = Number(data.conversion_result).toFixed(2);
            console.log('Converted Amount '+this.result);
        }catch(error){
            console.error('Error fetching exchange rate: ', error);
        }
    }
}