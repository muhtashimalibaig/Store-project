import { useState } from "react";

const useModel = () => {
  const [activeModel, setActiveModel] = useState<string | null>(null);

  const openModel = (name: string) => setActiveModel(name);
  const closeModel = () => setActiveModel(null);

  return {
    activeModel,
    openModel,
    closeModel,
  };
};

export default useModel;
