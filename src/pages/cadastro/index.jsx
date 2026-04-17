import { useNavigate } from "react-router-dom";
import { MdEmail, MdLock, MdPerson } from "react-icons/md";
import { useForm } from "react-hook-form";

import { Button } from "../../components/Button";
import { Header } from "../../components/Header";
import { Input } from "../../components/Input";
import { api } from "../../services/api";

import {
  Container,
  Title,
  Column,
  TitleCadastro,
  SubtitleCadastro,
  LoginText,
  Row,
  Wrapper,
  TermsText,
  SmallText,
} from "./styles";

const Cadastro = () => {
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    reValidateMode: "onChange",
    mode: "onChange",
  });

  const onSubmit = async (formData) => {
    try {
      const response = await api.post("/users", {
        nome: formData.nome,
        email: formData.email,
        senha: formData.senha,
      });

      if (response.data) {
        alert("Cadastro realizado com sucesso!");
        navigate("/login");
      }
    } catch (error) {
      console.log("erro cadastro", error);
      alert("Erro ao cadastrar usuário");
    }
  };

  return (
    <>
      <Header />
      <Container>
        <Column>
          <Title>
            A plataforma para você aprender com experts, dominar as principais
            tecnologias e entrar mais rápido nas empresas mais desejadas.
          </Title>
        </Column>

        <Column>
          <Wrapper>
            <TitleCadastro>Comece agora grátis</TitleCadastro>
            <SubtitleCadastro>
              Crie sua conta e make the change._
            </SubtitleCadastro>

            <form onSubmit={handleSubmit(onSubmit)}>
              <Input
                placeholder="Nome completo"
                leftIcon={<MdPerson />}
                name="nome"
                control={control}
                rules={{ required: "Nome é obrigatório" }}
              />
              {errors.nome && <span>{errors.nome.message}</span>}

              <Input
                placeholder="E-mail"
                leftIcon={<MdEmail />}
                name="email"
                control={control}
                rules={{ required: "E-mail é obrigatório" }}
              />
              {errors.email && <span>{errors.email.message}</span>}

              <Input
                type="password"
                placeholder="Password"
                leftIcon={<MdLock />}
                name="senha"
                control={control}
                rules={{ required: "Senha é obrigatória" }}
              />
              {errors.senha && <span>{errors.senha.message}</span>}

              <Button
                title="Criar minha conta"
                variant="secondary"
                type="submit"
              />
            </form>

            <TermsText>
              Ao clicar em <strong>"criar minha conta grátis"</strong>, declaro
              que aceito as Políticas de Privacidade e os Termos de Uso da DIO.
            </TermsText>

            <Row>
              <SmallText>Já tenho conta.</SmallText>
              <LoginText onClick={() => navigate("/login")}>
                Fazer login
              </LoginText>
            </Row>
          </Wrapper>
        </Column>
      </Container>
    </>
  );
};

export { Cadastro };