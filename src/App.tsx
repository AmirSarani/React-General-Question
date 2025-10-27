import { useState } from "react";
import Card from "./Components/Card";

function App() {
  const [openCard, setOpenCard] = useState<number | null>(null);

  return (
    <>
      <div className="flex justify-center items-center  w-full h-full">
        <div className="flex flex-col justify-center items-center gap-[20px]  w-full">
          <h1 className="text-[42px] " id="Title">
            general questions
          </h1>

          <Card
            p="do you accept all major credit cards?"
            isOpen={openCard === 0}
            onClick={() => setOpenCard(openCard === 0 ? null : 0)}
          >
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Est dolore
            illo dolores quia nemo doloribus quaerat, magni numquam repellat
            reprehenderit.
          </Card>

          <Card
            p="do you suppport local farmers?"
            isOpen={openCard === 1}
            onClick={() => setOpenCard(openCard === 1 ? null : 1)}
          >
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Est dolore
            illo dolores quia nemo doloribus quaerat, magni numquam repellat
            reprehenderit.
          </Card>

          <Card
            p="do you use organic ingredients?"
            isOpen={openCard === 3}
            onClick={() => setOpenCard(openCard === 3 ? null : 3)}
          >
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Est dolore
            illo dolores quia nemo doloribus quaerat, magni numquam repellat
            reprehenderit.
          </Card>
        </div>
      </div>
    </>
  );
}

export default App;
