import { Sponsors } from "../entity/sponsor.entity";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
@Injectable()
export class SponsorRepository {
  constructor(
    @InjectRepository(Sponsors)
    private readonly repository: Repository<Sponsors>,
  ) {}
async getSponsorshipStats() {
  return await this.repository
    .createQueryBuilder('sponsor')
    .leftJoin('sponsor.events', 'event')
    .select([
      'sponsor.id AS "sponsorId"',
      'sponsor.sponsorName AS "name"',
      'sponsor.industryName AS "industry"'
    ])
    .addSelect('COUNT(event.id)', 'totalEvents') 
    .groupBy('sponsor.id') 
    .getRawMany(); 
}
}
