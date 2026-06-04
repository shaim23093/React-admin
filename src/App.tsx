import { Admin, Resource } from "react-admin";
import jsonServerProvider from "ra-data-json-server";
import { Layout } from "./Layout";

import { EmployeeList }   from "./employees/EmployeeListe";
import { EmployeeCreate } from "./employees/EmployeeCreate";
import { EmployeeEdit }   from "./employees/EmployeeEdit";
import { EmployeeShow }   from "./employees/EmployeeShow";

// Le dataProvider fait le lien entre React-Admin et votre API REST
const dataProvider = jsonServerProvider("http://localhost:3002");

export function App() {
  return (
    <Admin dataProvider={dataProvider} layout={Layout}>
      <Resource
        name="employees"
        list={EmployeeList}
        create={EmployeeCreate}
        edit={EmployeeEdit}
        show={EmployeeShow}
      />
    </Admin>
  );
}