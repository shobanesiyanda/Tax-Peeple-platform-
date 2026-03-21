
import {useState} from 'react'
import Layout from '../components/Layout'

export default function Funnel(){

const[step,setStep]=useState(1)

return(
<Layout>

<h1 style={{fontSize:'36px'}}>Lead Funnel</h1>

<p>Company Partners style conversion flow</p>

<div style={{marginTop:'40px'}}>

{step===1 && (
<div>
<h2>Capture lead</h2>
<button onClick={()=>setStep(2)}>Continue</button>
</div>
)}

{step===2 && (
<div>
<h2>Select Service</h2>
<button onClick={()=>setStep(3)}>Continue</button>
</div>
)}

{step===3 && (
<div>
<h2>Bundle Upsell</h2>
<button onClick={()=>setStep(4)}>Continue</button>
</div>
)}

{step===4 && (
<div>
<h2>Checkout Summary</h2>
<p>Lead captured and routed</p>
</div>
)}

</div>

</Layout>
)
}
