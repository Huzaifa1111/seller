import { useFormContext } from 'react-hook-form';
import UploadZone from '@/components/ui/file-upload/product-upload-zone';
import FormGroup from '@/components/form-group';
import cn from '@/utils/class-names';
import ProductFeaturedImage from './featured-image';

interface ProductMediaProps {
  className?: string;
  featuredImage?: any;
  imagesGallery?: any;
}

export default function ProductMedia({
  className,
  featuredImage,
  imagesGallery,
}: ProductMediaProps) {
  const {
    getValues,
    setValue,
    formState: { errors },
  } = useFormContext();
  const images = !!imagesGallery?.length && [...imagesGallery];
  return (
    <>
      <ProductFeaturedImage featuredImage={featuredImage} />
      <FormGroup
        title="Gallery Images"
        description="Upload product gallery images here"
        className={cn(className)}
      >
        <UploadZone
          className="col-span-full"
          name="imagesGallery"
          getValues={getValues}
          setValue={setValue}
          images={images}
        />
      </FormGroup>
    </>
  );
}
