

const Card = ({title, description, image}) => {
  return (
    <div className="card">

       <img className="card-img" src={image} alt={title} />

      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{description}</p>
      </div>

    </div>
  )
}

export default Card
