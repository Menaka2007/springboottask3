import { useMemo, useState } from 'react';

/*function Parent() {
    const[x,setX]=useState(0);
    const[y,setY]=useState(199);
    useEffect(()=>{
        setX(100);
        // setY(200);
    }, [y]);
    console.log("x",x);
    console.log("y",y);
    return (
        <div>
            <h1>home page</h1>
            <h1>{x}</h1>
            <button onClick={()=>setX(x+1)}>click me</button>
            <h2>{y}</h2>
            <button onClick={()=>setY(y+1)}>click me</button>
            </div>
    )

}

export default Parent;*/

function Parent(){
    const [number, setNumber] = useState(0);
    const [dark, setDark] = useState(false);
    const double = useMemo(() => doubleNumber(number), [number]);
    const themeStyles = {
        backgroundColor: dark ? 'black' : 'white',
        color: dark ? 'white' : 'black',
        padding: '1rem',
    };

    return (
        <div>
            <h1>Home</h1>
            <label>
                Number:{' '}
                <input
                    type="number"
                    value={number}
                    onChange={(event) => setNumber(Number(event.target.value))}
                />
            </label>
            <button type="button" onClick={() => setDark((current) => !current)}>
                Change theme
            </button>
            <div style={themeStyles}>{double}</div>
        </div>
    );
}

function doubleNumber(num) {
    return num * 2;
}

export default Parent;















/*function Parent() {
    const[count,setCount]=useState(0);
    const addCount=()=>{
        setCount(count+1);
    }
    const decCount=()=>{
        setCount(count-1);
    }
    return(
        <div>
            <div>Count: {count}</div>
            <button onClick={addCount}>Increment</button>
            <button onClick={decCount}>Decrement</button>
            <button onClick={()=>setCount(0)}>Reset</button>
            <Child count={count}/>

        </div>
        
    )
}
*/