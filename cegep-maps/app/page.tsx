"use client";
import React from "react";
import Image from "next/image";

import Header from "./components/Header";
import Table from "./components/Table";
import RouteMenu from "./components/RouteMenu";

import { SearchAlgorithm, getAllRooms, Route, Rooms } from "@/logic/menuUtils";

const Home: React.FC = () => {
  const rooms: Rooms = React.useMemo(() => getAllRooms(), []);
  const algorithm = React.useMemo(() => new SearchAlgorithm(), []);

  const [location, setLocation] = React.useState<string[]>(
    Object.values(rooms)[0][0]
  );
  const [isSearching, setIsSearching] = React.useState<boolean>(false);
  const [destination, setDestination] = React.useState<string[]>([]);
  const [back, setBack] = React.useState<boolean>(false);
  const [favourite, setFavourite] = React.useState<string[]>([]);
  const [favourites, setFavourites] = React.useState<string[][]>([]);

  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [result, setResult] = React.useState<[string, Route]>(["", new Map()]);

  const [searchValue, setSearchValue] = React.useState<string>("");
  const [searchReturn, setSearchReturn] = React.useState<Rooms>({});
  const [variableMagique, setVariableMagique] = React.useState<boolean>(false);

  const [favouritesObject, setFavouritesObject] = React.useState<Rooms>({});

  function tableSwitcher() {
    if (isLoading) {
      return (
        <div className="flex flex-grow justify-center items-center">
          <div className="loading loading-lg" />
        </div>
      );
    } else if (destination.length !== 0) {
      return (
        <>
          <span className="text-primary text-2xl mt-[-0.5rem] mb-2">
            Destination vers{" "}
            {destination[0] === destination[1]
              ? destination[0]
              : destination[0] + " (" + destination[1] + ")"}
          </span>
          <RouteMenu object={result} />
        </>
      );
    } else if (variableMagique) {
      return (
        <Table
          object={searchReturn}
          location={location}
          favourites={favourites}
          setDestination={setDestination}
          setLocation={setLocation}
          setFavourite={setFavourite}
        />
      );
    } else {
      if (favourites.length !== 0)
        return (
          <>
            <Table
              object={favouritesObject}
              location={location}
              favourites={favourites}
              setDestination={setDestination}
              setLocation={setLocation}
              setFavourite={setFavourite}
              isFavourite={true}
            />
            <Table
              object={rooms}
              location={location}
              favourites={favourites}
              setDestination={setDestination}
              setLocation={setLocation}
              setFavourite={setFavourite}
            />
          </>
        );
      else
        return (
          <Table
            object={rooms}
            location={location}
            favourites={favourites}
            setDestination={setDestination}
            setLocation={setLocation}
            setFavourite={setFavourite}
          />
        );
    }
  }

  React.useEffect(() => {
    if (isSearching && !variableMagique && searchValue !== "") {
      setVariableMagique(true);
    } else if (variableMagique && searchValue === "") {
      setVariableMagique(false);
    }
  }, [isSearching, searchValue, variableMagique]);

  React.useEffect(() => {
    if (destination.length !== 0 && back) setDestination([]);
    else if (variableMagique && back) {
      setVariableMagique(false);
      setSearchValue("");
    }
    setBack(false);
  }, [back, destination, isSearching, variableMagique]);

  React.useEffect(() => {
    if (favourite.length !== 0) {
      if (favourites.includes(favourite)) {
        setFavourites((prevFavourites) =>
          prevFavourites.filter((item) => item !== favourite)
        );

        setFavouritesObject((prevFavouritesObject) => {
          const newFavouritesObject = { ...prevFavouritesObject };
          newFavouritesObject["Favoris"] = newFavouritesObject[
            "Favoris"
          ].filter((item) => item !== favourite);
          return newFavouritesObject;
        });
      } else {
        if (Object.keys(favouritesObject).length === 0)
          setFavouritesObject({ Favoris: [favourite] });
        else
          setFavouritesObject((prevFavouritesObject) => ({
            ...prevFavouritesObject,
            Favoris: [...prevFavouritesObject["Favoris"], favourite],
          }));

        setFavourites((prevFavourites) => [...prevFavourites, favourite]);
      }

      setFavourite([]);
    }
  }, [favourite, favourites, favouritesObject]);

  React.useEffect(() => {
    const lowerCaseSearchValue = searchValue.toLowerCase();
    const filteredRooms = Object.entries(rooms).reduce(
      (acc, [section, stringArrays]) => {
        const filteredStringArrays = stringArrays.filter((stringArray) =>
          stringArray.some((str) =>
            str.toLowerCase().includes(lowerCaseSearchValue)
          )
        );
        if (filteredStringArrays.length > 0) {
          acc[section] = filteredStringArrays;
        }
        return acc;
      },
      {} as { [section: string]: string[][] }
    );
    if (Object.keys(filteredRooms).length === 0)
      setSearchReturn({ "Aucun résultat": [] });
    else setSearchReturn(filteredRooms);
  }, [searchValue, rooms]);

  const fetchDirections: () => void = React.useCallback(() => {
    setIsLoading(true);
    const [distance, directions] = algorithm.results(
      location[0],
      destination[0]
    );
    const title: string =
      "Depuis " +
      (location[0] === location[1]
        ? location[0]
        : location[0] + " (" + location[1] + ")") +
      " : " +
      distance +
      " mètres";

    setResult([title, new Map(directions)]);
    setIsLoading(false);
  }, [algorithm, destination, location]);

  React.useEffect(() => {
    if (destination.length !== 0) {
      fetchDirections();
    }
  }, [fetchDirections, destination]);

  return (
    <main className="overflow-hidden">
      <Image
        src="/cegep.jpg"
        alt="Image du Cégep, provenant d'Omnivox"
        width={1920}
        height={1080}
        className="absolute top-0 left-0 object-cover w-full h-full z-0"
      />
      <div className="w-full lg:w-1/2 md:w-2/3 sm:w-3/4 h-dvh ml-auto mr-auto p-4">
        <div className="relative top-0 flex flex-col justify-start h-full bg-base-100 p-4 rounded-box shadow-xl overflow-hidden z-10">
          <Header
            location={location[1]}
            searchValue={searchValue}
            isButtonShown={variableMagique || destination.length !== 0}
            setSearchValue={setSearchValue}
            setIsSearching={setIsSearching}
            setBackPressed={setBack}
            isSearchShown={destination.length === 0}
          />
          {tableSwitcher()}
        </div>
      </div>
    </main>
  );
};

export default Home;
