import Card from '../components/Card'
import data from "../assets/data.json"

const Home = () => {
  return (
    <div>

        <div className='card-container'>
              {data.map((item) => (
                <Card
                  key={item.id}
                  title={item.title}
                  description={item.description}
                  image={item.image}
                />
              ))}
        </div>
      
    </div>
  )
}

export default Home
