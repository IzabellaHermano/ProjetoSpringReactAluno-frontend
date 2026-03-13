// Importação dos componentes do Material UI
// Esses componentes criam a barra superior do sistema
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
// Componente Menu recebe uma função chamada onLogout
// Essa função vem do App.js
function Menu({ onLogout, setTelaAtiva }) {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Sistema Acadêmico
        </Typography>
        {/* Botão para ir ao Dashboard */}
        <Button color="inherit" onClick={() => setTelaAtiva("dashboard")}>
          Dashboard
        </Button>
        {/* Botão para acessar a área de alunos */}
        <Button color="inherit" onClick={() => setTelaAtiva("alunos")}>
          Alunos
        </Button>
        <Button color="inherit" onClick={onLogout}>
          Sair
        </Button>
      </Toolbar>
    </AppBar>
  );
}
// Exporta o componente para ser usado no App.js
export default Menu;
