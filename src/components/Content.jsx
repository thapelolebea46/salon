
import "./Content.scss";
import { contentData } from "./Data";

const Content = ({ type }) => {


  const data = contentData[type];

  if (!data) return <p>Service not found</p>;

  return (
    <section className="content">
      <h2 className="content__title">{data.title}</h2>

      <div className="content__grid">
        {data.items.map((item, index) => (
          <div
            key={index}
            className="content-card"
           
          >
            <img src={item.img} alt={item.name} />
            <div className="content-card__info">
              <h4>{item.name}</h4>
              <p>{item.price}</p>
            </div>
          </div>
        ))}
      </div>

 

    </section>
  );
};

export default Content;
