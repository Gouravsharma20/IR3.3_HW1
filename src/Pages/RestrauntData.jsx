import {useParams} from "react-router-dom"

const AboutRestro = () => {

    const {restroId} = useParams()

    const restroData = [{
        id:1,
        name:"The Golden Spoon",
        cusine:"italian",
        location:"123 Main Road , cityville",
        rating:4.5,
        highlight:"Experiance authentic italian cusine in a cosy atmosphere",
        menu:[{name:"Spaghetti Carbonara",price:15},{name:"Margharita pizza",price:12},{name:"Tiramisu",price:8}]
    },{
        id:2,
        name:"The Golden Spoon",
        cusine:"italian",
        location:"123 Main Road , cityville",
        rating:4.5,
        highlight:"Experiance authentic italian cusine in a cosy atmosphere",
        menu:[{name:"Spaghetti Carbonara",price:15},{name:"Margharita pizza",price:12},{name:"Tiramisu",price:8}]
    }]

    const data = restroData.find(restroData=>restroData.id == restroId)

    const menuData = data.menu.map((restro) => {
  return (
    <div key={restro.name} className="col-md-4 mb-3">
      <div className="card h-100">
        <div className="card-body">
          <h5 className="card-title">{restro.name}</h5>
          <p className="card-text">Price: ${restro.price}</p>
        </div>
      </div>
    </div>
  )
})


    
    return (
        <main className="container py-4">
        <h1>{data.name}</h1>
        <p>Cusine:{data.cusine}</p>
        <p>Location:{data.location}</p>
        <p>Rating:{data.rating}</p>
        <p>{data.highlight}</p>
        <hr/>
        <h3>Menu</h3>
        <div className="row">
      {menuData}
    </div>
        </main>
    )


}

export default AboutRestro