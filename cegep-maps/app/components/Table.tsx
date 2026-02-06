import React from "react";

import LocationSearchingIcon from "@mui/icons-material/LocationSearching";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import StarOutlineRoundedIcon from "@mui/icons-material/StarOutlineRounded";

type Props = {
  object: { [title: string]: string[][] };
  location: string[];
  favourites: string[][];
  setDestination: React.Dispatch<React.SetStateAction<string[]>>;
  setLocation: React.Dispatch<React.SetStateAction<string[]>>;
  setFavourite: React.Dispatch<React.SetStateAction<string[]>>;
  isFavourite?: boolean;
};

const Table: React.FC<Props> = ({
  object,
  location,
  favourites,
  setDestination,
  setLocation,
  setFavourite,
  isFavourite = false,
}: Props) => {
  return (
    <div
      className={
        "rounded-btn border border-base-content border-opacity-25 overflow-auto no-scrollbar" +
        (isFavourite ? " h-56 mb-4" : " flex-shrink")
      }
    >
      <table className="table table-pin-rows">
        {Object.keys(object).map((head, index) => {
          return (
            <React.Fragment key={index}>
              <thead>
                <tr>
                  <th className="bg-neutral text-neutral-content">{head}</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(object[head]).map((content) => {
                  return (
                    <tr key={index}>
                      <td
                        className={
                          "flex justify-between items-center bg-base-200 text-base-content cursor-pointer"
                        }
                        onClick={() =>
                          setDestination && setDestination(content)
                        }
                      >
                        {content[1]}
                        <div>
                          <button
                            className={
                              "btn btn-xs mr-2" +
                              (location === content ? " btn-info" : "")
                            }
                            onClick={(event) => {
                              event.stopPropagation();
                              setLocation(content);
                            }}
                          >
                            {location === content ? (
                              <MyLocationIcon
                                style={{
                                  fontSize: 20,
                                }}
                              />
                            ) : (
                              <LocationSearchingIcon
                                style={{
                                  fontSize: 20,
                                }}
                              />
                            )}
                          </button>
                          <button
                            className={
                              "btn btn-xs" +
                              (favourites.includes(content)
                                ? " btn-primary"
                                : "")
                            }
                            onClick={(event) => {
                              event.stopPropagation();
                              setFavourite && setFavourite(content);
                            }}
                          >
                            <StarOutlineRoundedIcon
                              style={{
                                fontSize: 20,
                              }}
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </React.Fragment>
          );
        })}
      </table>
    </div>
  );
};

export default Table;
