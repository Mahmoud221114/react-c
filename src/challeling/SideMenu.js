import TagButton from "./TagButton";

export default function SideMenu() {
  const myTags = [
    {
      id: 1,
      img: "../img.jpeg",
      name: "الاكثر شهره",
      icon: "dfdfd",
    },
    {
      id: 2,
      img: "../img.jpeg",
      name: "الاكثر شهره",
      icon: {
        name: "11111",
      },
    },
    {
      id: 3,
      img: "../img.jpeg",
      name: "الاكثر شهره",
      icon: "icon3",
    },
  ];
  const renderedTags = myTags.map((tag) => (
    <TagButton
      key={tag.id}
      img={tag.img}
      name={tag.name}
      icon={tag.icon.name || tag.icon}
    />
  ));
  return <div style={{ border: "solid teal 5px" }}>{renderedTags}</div>;
}
