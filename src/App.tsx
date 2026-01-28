import { ParamEditor, type Param, type Model } from "./ParamEditor";
import { useRef } from "react";

function App() {
  const editorRef = useRef<ParamEditor>(null);

  const params: Param[] = [
    { id: 1, name: "Назначение", type: "string" },
    { id: 2, name: "Длина", type: "string" },
  ];

  const model: Model = {
    paramValues: [
      { paramId: 1, value: "повседневное" },
      { paramId: 2, value: "макси" },
    ],
    colors: [],
  };

  const handleGetModel = () => {
    const result = editorRef.current?.getModel();
    console.log("MODEL:", result);
    alert(JSON.stringify(result, null, 2));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Редактор параметров</h2>

      <ParamEditor ref={editorRef} params={params} model={model} />

      <button onClick={handleGetModel} style={{ marginTop: 20 }}>
        Получить Model
      </button>
    </div>
  );
}

export default App;
