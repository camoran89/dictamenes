import { Module } from '@nestjs/common';
import { DictamenController, CatalogsController } from './controllers';
import { DictamenModule } from '../database/modules/dictamen.module';
import { CatalogsModule } from '../database/modules/catalogs.module';

/**
 * Módulo HTTP para los controladores de la API
 */
@Module({
  imports: [DictamenModule, CatalogsModule],
  controllers: [DictamenController, CatalogsController],
})
export class HttpModule {}
