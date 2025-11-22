import React, { useEffect, useState } from "react";
import { Card, FormField, Loader } from "../components";

const RenderCards = ({ data, title }) => {
  if (data?.length > 0) {
    return data.map((post) => <Card key={post._id} {...post} />);
  }
  return (
    <h2 className="mt-5 font-semibold text-pink-300 text-lg uppercase">
      {title}
    </h2>
  );
};

const Home = () => {
  const [loading, setLoading] = useState(false);
  const [allPosts, setAllPosts] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [searchTimeout, setSearchTimeout] = useState(null);
  const [searchedResults, setSearchedResults] = useState([]);

  const fetchPosts = async () => {
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/v1/post");
      if (response.ok) {
        const result = await response.json();
        setAllPosts(result.data.reverse());
      }
    } catch (err) {
      alert("Failed loading posts: " + err.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSearchChange = (e) => {
    clearTimeout(searchTimeout);
    setSearchText(e.target.value);
    setSearchTimeout(
      setTimeout(() => {
        const results = allPosts.filter(
          (item) =>
            item.name.toLowerCase().includes(e.target.value.toLowerCase()) ||
            item.prompt.toLowerCase().includes(e.target.value.toLowerCase())
        );
        setSearchedResults(results);
      }, 500)
    );
  };

  const showResults = searchText ? searchedResults : allPosts;

  return (
    <>
      <h1 className="font-extrabold text-4xl mb-3 bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
        Community Showcase
      </h1>

      <p className="text-gray-400 mb-10 max-w-xl">
        Explore stunning images generated with AI. Search by prompt or creator.
      </p>

      <FormField
        labelName="Search posts"
        type="text"
        name="text"
        placeholder="Search..."
        value={searchText}
        handleChange={handleSearchChange}
      />

      <div className="mt-10">
        {loading ? (
          <div className="flex justify-center items-center"><Loader /></div>
        ) : (
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <RenderCards data={showResults} title="No results found" />
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
