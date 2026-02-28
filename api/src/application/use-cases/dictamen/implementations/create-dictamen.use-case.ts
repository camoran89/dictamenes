import { Injectable, Inject } from '@nestjs/common';
import { ICreateDictamenUseCase } from '../interfaces/create-dictamen.use-case.interface';
import { ICreateDictamenInput } from '../interfaces/create-dictamen-input.interface';
import { Dictamen } from '../../../../domain/entities/dictamen.entity';
import { IDictamenRepository } from '../../../../domain/repositories/dictamen.repository.interface';
import { DictamenStatus } from '../../../../domain/enums/dictamen-status.enum';
import { DictamenStage } from '../../../../domain/enums/dictamen-stage.enum';
import { QualificationReason } from '../../../../domain/enums/qualification-reason.enum';
import { DICTAMEN_REPOSITORY_TOKEN } from '../../../constants/injection-tokens.const';
import { calculateAge } from '../../../utils/calculate-age.util';

/**
 * Caso de uso para crear un nuevo dictamen
 */
@Injectable()
export class CreateDictamenUseCase implements ICreateDictamenUseCase {
  constructor(
    @Inject(DICTAMEN_REPOSITORY_TOKEN)
    private readonly dictamenRepository: IDictamenRepository,
  ) {}

  async execute(input: ICreateDictamenInput): Promise<Dictamen> {
    const dictamenNumber = await this.dictamenRepository.generateNextDictamenNumber();
    const age = calculateAge(input.patientData.birthDate);

    const dictamen = Dictamen.create({
      dictamenNumber,
      dictamenType: Dictamen.determineDictamenType(age),
      status: DictamenStatus.DRAFT,
      currentStage: DictamenStage.GENERAL_INFO,
      createdAt: new Date(),
      updatedAt: new Date(),
      receptionDate: input.receptionDate,
      evaluationDate: input.evaluationDate,
      qualificationReason: input.qualificationReason as QualificationReason,
      applicantName: input.applicantName,
      receiverData: input.receiverData,
      patientData: {
        ...input.patientData,
        age,
      },
      affiliationData: input.affiliationData,
      clinicalSummary: input.clinicalSummary,
      pathologies: input.pathologies || [],
      specialistConcepts: input.specialistConcepts || [],
      paraclinicalResults: input.paraclinicalResults || [],
      deficiencies: input.deficiencies || [],
      adultOccupationalRole: input.adultOccupationalRole,
      childOccupationalRole: input.childOccupationalRole,
      elderlyOccupationalRole: input.elderlyOccupationalRole,
      otherOccupationalAreas: input.otherOccupationalAreas,
      results: input.results,
      receiverSignature: input.receiverSignature,
      doctorSignature: input.doctorSignature,
    });

    return this.dictamenRepository.save(dictamen);
  }
}
