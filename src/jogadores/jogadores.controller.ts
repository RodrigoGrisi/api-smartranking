import { Body, Controller, Post } from '@nestjs/common';
import { CriarJogadorDto } from './dtos/criarJogador.dto';

@Controller('api/v1/jogadores')
export class JogadoresController {

  @Post()
  async CriarAtualizarJogador(
    @Body() criarJogadorDto: CriarJogadorDto,
  ) {

    const { nome, telefoneCelular, email } = criarJogadorDto;
    return JSON.stringify({
      nome: nome,
      contato: telefoneCelular,
      email: email,
    });
  }
}
