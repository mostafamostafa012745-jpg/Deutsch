import {
  Controller,
  Get,
  Inject,
  Param,
  Query
} from "@nestjs/common";
import {
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags
} from "@nestjs/swagger";

import {
  DictionaryLookupQuerySchema,
  LemmaParamSchema,
  type DictionaryLookupQuery
} from "@deutsch/contracts";

import { ZodValidationPipe } from "../common/zod-validation.pipe.js";
import { DictionaryService } from "./dictionary.service.js";

export const DICTIONARY_SERVICE = Symbol("DICTIONARY_SERVICE");

@ApiTags("Dictionary")
@Controller("dictionary")
export class DictionaryController {
  constructor(
    @Inject(DICTIONARY_SERVICE)
    private readonly dictionary: DictionaryService
  ) {}

  @Get(":lemma")
  @ApiOperation({
    summary: "Look up a German lemma or an inflected form",
    description:
      "Returns distinct lexemes, senses, locale-specific glosses, examples, and known forms."
  })
  @ApiParam({
    name: "lemma",
    example: "gehen",
    description: "German headword or an inflected form such as ging"
  })
  @ApiQuery({
    name: "locale",
    required: false,
    example: "ar",
    description: "Language used for translations; Arabic is the default."
  })
  @ApiOkResponse({
    description: "Dictionary matches with their senses and grammatical forms."
  })
  async lookup(
    @Param("lemma", new ZodValidationPipe(LemmaParamSchema))
    lemma: string,
    @Query(new ZodValidationPipe(DictionaryLookupQuerySchema))
    query: DictionaryLookupQuery
  ) {
    return this.dictionary.lookup(lemma, query);
  }
}
