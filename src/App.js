import "./App.css";
import Header from "./challeling/Header";
import Post from "./challeling/Post";
import SideMenu from "./challeling/SideMenu";

function App() {
  const myPosts = [
    {
      id: 1,
      namPer: "post 1",
      text: "this is the post 1",
      p: "the post 1",
    },
    {
      id: 2,
      namPer: "post 2",
      text: "this is the post 2",
      p: "the post 2",
    },
    {
      id: 3,
      namPer: "post 3",
      text: "this is the post 3",
      p: "the post 3",
    },
    {
      id: 4,
      namPer: "post 4",
      text: "this is the post 4",
      p: "the post 4",
    },
  ];
  const renderedPosts = myPosts.map((post) => (
    <Post key={post.id} namPer={post.namPer} text={post.text} p={post.p} />
  ));
  return (
    <div className="App">
      <Header />

      <div style={{ display: "flex", justifyContent: "center" }}>
        <div
          style={{ width: "60%", display: "flex", justifyContent: "center" }}
        >
          {/* == POSTS CONTAINER == */}
          <div style={{ width: "70%" }}>{renderedPosts}</div>

          <div style={{ width: "30%", marginTop: "25px" }}>
            <SideMenu />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
