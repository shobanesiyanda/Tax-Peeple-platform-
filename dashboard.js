
import Layout from '../components/Layout'

export default function Dashboard(){

return(
<Layout>

<h1 style={{fontSize:'36px'}}>Founder Dashboard</h1>

<div style={{marginTop:'40px',display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'20px'}}>

<div style={{background:'#111',padding:'20px'}}>
<div>Compliance Score</div>
<div style={{fontSize:'28px',fontWeight:'bold'}}>83/100</div>
</div>

<div style={{background:'#111',padding:'20px'}}>
<div>Companies</div>
<div style={{fontSize:'28px',fontWeight:'bold'}}>2</div>
</div>

<div style={{background:'#111',padding:'20px'}}>
<div>Orders</div>
<div style={{fontSize:'28px',fontWeight:'bold'}}>3</div>
</div>

<div style={{background:'#111',padding:'20px'}}>
<div>Alerts</div>
<div style={{fontSize:'28px',fontWeight:'bold'}}>2</div>
</div>

</div>

</Layout>
)
}
