import  { useState } from 'react';

function App() {
  const[color, setColor] = useState('olive');

  // function changeColor(newColor) {
  //   setColor(newColor);
  // }  
  return (
    <div className=" w-full h-screen duuration-200"
    style={{backgroundColor: color}}>
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2"> 
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white rounded-3xl px-3 py-2">
          <button
          onClick={() => setColor('red')}
          className='outline-none px-4 py-1 rounded-full shadow-lg text-black'
          style={{backgroundColor:'red'}}>red</button>
          <button
          onClick={() => setColor('blue')}
          className='outline-none px-4 py-1 rounded-full shadow-lg text-black'
          style={{backgroundColor:'blue'}}>blue</button>
          <button
          onClick={() => setColor('purple')}
          className='outline-none px-4 py-1 rounded-full shadow-lg text-black'
          style={{backgroundColor:'purple'}}>purple</button>
          <button
          onClick={() => setColor('orange')}
          className='outline-none px-4 py-1 rounded-full shadow-lg text-black'
          style={{backgroundColor:'orange'}}>orange</button>



        </div>
      </div>    
    </div>
  );
}

export default App;
