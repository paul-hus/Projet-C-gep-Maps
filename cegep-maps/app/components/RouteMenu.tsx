import React from "react";

// import TurnLeftRoundedIcon from '@mui/icons-material/TurnLeftRounded';
// import TurnRightRoundedIcon from '@mui/icons-material/TurnRightRounded';
// import StraightRoundedIcon from '@mui/icons-material/StraightRounded';
// import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
// import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded';

type Props = {
  object: [string, Map<string, [number, string]>];
};

const RouteMenu: React.FC<Props> = ({ object }: Props) => {
  return (
    <div className="rounded-btn border border-base-content border-opacity-25 flex-shrink overflow-auto no-scrollbar">
      <table className="table table-pin-rows">
        <thead>
          <tr>
            <th className="bg-neutral text-neutral-content">{object[0]}</th>
          </tr>
        </thead>

        <tbody>
          {Array.from(object[1].entries()).map(([key, value], index) => {
            const getSwitchValue = (v: [number, string]) => {
              switch (v[1]) {
                case "f":
                  return `Dans ${v[0]} mètres, continuez tout droit.`;
                case "r":
                  return `Dans ${v[0]} mètres, tournez à droite.`;
                case "l":
                  return `Dans ${v[0]} mètres, tournez à gauche.`;
                case "u":
                  return `Montez les marches pendant ${v[0]} mètres.`;
                case "d":
                  return `Descendez les marches pendant ${v[0]} mètres.`;
                default:
                  return `Restez en place.`;
              }
            };

            return (
              <tr key={index}>
                <td
                  className={
                    "flex justify-between items-center bg-base-200 text-base-content"
                  }
                >
                  {key.split("-")[1].length === 4
                    ? key.split("-")[1][0] + "-" + key.split("-")[1].slice(1)
                    : key.split("-")[1].slice(0, 2)}
                  <span>{getSwitchValue(value)}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default RouteMenu;
