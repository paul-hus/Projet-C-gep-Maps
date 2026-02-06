"use client";
import React from "react";

import ArrowBackIosRoundedIcon from "@mui/icons-material/ArrowBackIosRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

type Props = {
  location: string;
  searchValue: string;
  isButtonShown: boolean;
  isSearchShown: boolean;
  setSearchValue: React.Dispatch<React.SetStateAction<string>>;
  setIsSearching: React.Dispatch<React.SetStateAction<boolean>>;
  setBackPressed: React.Dispatch<React.SetStateAction<boolean>>;
};

const Header: React.FC<Props> = ({
  location,
  searchValue,
  isButtonShown,
  setSearchValue,
  setIsSearching,
  setBackPressed,
  isSearchShown,
}: Props) => {
  return (
    <div className="flex flex-col">
      <div className="flex flex-row justify-between">
        <h1 className="text-primary text-4xl font-semibold">Cégep Maps</h1>
        <button
          className={
            "btn h-10 border border-base-content border-opacity-25 flex content-center text-base-content" +
            (isButtonShown ? "" : " opacity-0")
          }
          disabled={!isButtonShown}
          onClick={() => setBackPressed(true)}
        >
          <ArrowBackIosRoundedIcon style={{ fontSize: 20 }} />
          <span className="hidden sm:inline">Retour</span>
        </button>
      </div>

      <h2
        className={
          "text-base-content opacity-50" +
          (isSearchShown ? " mb-2" : " mb-[-0.5rem]")
        }
      >
        Vous êtes ici : {location}
      </h2>

      {isSearchShown && (
        <label
          htmlFor="searchBox"
          className="input input-bordered flex items-center h-12 sm:h-8 text-base-content bg-base-200"
        >
          <SearchRoundedIcon
            className="sm:ml-[-0.5rem] mr-3 sm:mr-1 transition-opacity"
            style={{ fontSize: 20 }}
          />
          <input
            id="searchBox"
            className="grow text-base-content placeholder-base-content placeholder-opacity-50 overflow-hidden"
            type="text"
            placeholder="Rechercher"
            value={searchValue}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
              setSearchValue(event.target.value)
            }
            onFocus={() => setIsSearching(true)}
            onBlur={() => setIsSearching(false)}
          />
        </label>
      )}

      <div className="divider mt-2 mb-2" />
    </div>
  );
};

export default Header;
