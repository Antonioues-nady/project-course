import { PipeTransform, Injectable}  from '@nestjs/common';

@Injectable()
export class ValidationLog implements PipeTransform {
  transform(value: any) {
    console.log(`this log-1: ${value}`);
    return value;
  }
}
