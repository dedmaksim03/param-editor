import React from "react";

export interface Param {
  id: number;
  name: string;
  type: "string";
}

export interface ParamValue {
  paramId: number;
  value: string;
}

export interface Model {
  paramValues: ParamValue[];
  colors: any[];
}

export interface Props {
  params: Param[];
  model: Model;
}

interface State {
  values: Record<number, string>;
}

export class ParamEditor extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);

    const initialValues: Record<number, string> = {};

    props.params.forEach((param) => {
      const existing = props.model.paramValues.find(
        (pv) => pv.paramId === param.id
      );
      initialValues[param.id] = existing?.value ?? "";
    });

    this.state = {
      values: initialValues,
    };
  }

  private handleChange = (paramId: number, value: string) => {
    this.setState((prev) => ({
      values: {
        ...prev.values,
        [paramId]: value,
      },
    }));
  };

  /** Возвращает полную структуру Model */
  public getModel(): Model {
    return {
      ...this.props.model,
      paramValues: Object.entries(this.state.values).map(
        ([paramId, value]) => ({
          paramId: Number(paramId),
          value,
        })
      ),
    };
  }

  render() {
    const { params } = this.props;
    const { values } = this.state;

    return (
      <div>
        {params.map((param) => (
          <div key={param.id} style={{ marginBottom: 12 }}>
            <label>
              <div>{param.name}</div>
              <input
                type="text"
                value={values[param.id] ?? ""}
                onChange={(e) =>
                  this.handleChange(param.id, e.target.value)
                }
              />
            </label>
          </div>
        ))}
      </div>
    );
  }
}
