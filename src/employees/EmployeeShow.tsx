import {
    Show,
    SimpleShowLayout,
    TextField,
    EmailField,
    NumberField,
    BooleanField,
    TopToolbar,
    ListButton,
    EditButton,
  } from "react-admin";
  
  // Barre d'actions en haut de la page détail
  const ShowActions = () => (
    <TopToolbar>
      <ListButton />   {/* bouton retour à la liste */}
      <EditButton />   {/* bouton modifier */}
    </TopToolbar>
  );
  
  export const EmployeeShow = () => (
    <Show actions={<ShowActions />}>
      <SimpleShowLayout>
        <TextField   source="firstname"  label="Prénom"      />
        <TextField   source="lastname"   label="Nom"         />
        <EmailField  source="email"      label="Email"       />
        <TextField   source="department" label="Département" />
        <NumberField
          source="salary"
          label="Salaire"
          options={{ style: "currency", currency: "EUR" }}
        />
        <BooleanField source="active" label="Actif" />
      </SimpleShowLayout>
    </Show>
  );