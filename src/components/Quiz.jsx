import { useState } from 'react';
import '../App.css'


export default function Quiz(){
   const questionsbank =[
        
        {
            questions:'what is the capital of france',
            options:['Berlin', 'London', 'Paris', 'Rome'],
            answer : 'Paris'
    },
    {
          questions:'what is the capital du bf',
            options:['Bobo', 'Ouaga', 'Paris', 'Rome'],
            answer : 'ouaga'
    }
    ];


    const [optionselect, setOptionselect] = useState('none')
    const [color , setColor] = useState('none')
    function handleselected(item){


            setOptionselect(item)
            if( item == questionsbank[0].answer ){
               setColor('green')
            }
        

    }
    return(
        <>
        <section>

        <h1>Questions</h1>
        <div className='choices'>

        <p className="option">{questionsbank[0].questions}</p>
        {questionsbank[0].options.map((item, index) =>(
        <button key={index} onClick={() => handleselected(item)} className={color}>{item}</button>))}
        <p>Your choice {optionselect}</p>
        </div>
        </section>
        
        </>
    )
}